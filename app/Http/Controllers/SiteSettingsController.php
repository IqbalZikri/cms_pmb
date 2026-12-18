<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\SiteSettings;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Storage;

class SiteSettingsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/site-settings', [
            'site_setting' => SiteSettings::pluck('setting_value', 'setting_key'),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([
            'nama_website' => ['required', 'string', 'max:255'],
            'deskripsi_website' => ['nullable', 'string'],
            'logo_url' => ['nullable', 'image', 'max:2048'],
            'facebook_url' => ['nullable', 'url'],
            'instagram_url' => ['nullable', 'url'],
            'twitter_url' => ['nullable', 'url'],
            'telepon' => ['nullable', 'string', 'max:20'],
            'email' => ['nullable', 'email'],
            'alamat' => ['nullable', 'string'],
            'whatsapp_number' => ['nullable', 'string', 'max:20'],
            'daftar_url' => ['nullable', 'string', 'max:255'],
            'gambar_banner_1' => ['nullable', 'image', 'max:2048'],
            'gambar_banner_2' => ['nullable', 'image', 'max:2048'],
            'gambar_banner_3' => ['nullable', 'image', 'max:2048'],
            'popup_aktif' => ['nullable', 'in:0,1'],
            'popup_judul' => ['nullable', 'string', 'max:255'],
            'popup_link' => ['nullable', 'url', 'max:255'],
            'popup_gambar' => ['nullable', 'image', 'max:2048'],
        ]);

        $image = [
            'logo_url',
            'gambar_banner_1',
            'gambar_banner_2',
            'gambar_banner_3',
            'popup_gambar',
        ];

        try {
            foreach ($image as $item) {
                if ($request->hasFile($item)) {
                    $path = $request->file($item)->store('site', 'public');
                    $validated[$item] = Storage::url($path);
                } else {
                    unset($validated[$item]); // jangan timpa logo lama dengan null
                }
            }

            foreach ($validated as $key => $value) {
                SiteSettings::updateOrCreate(
                    ['setting_key' => $key],
                    ['setting_value' => $value]
                );
            }

            return back()->with('success', 'Pengaturan berhasil disimpan.');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

}
